import { AxiosError } from 'axios';
import { IAxioDataError } from '../interfaces';
import { showToast } from './ShowToast';

// export function ShowRequestError(err: AxiosError<unknown, unknown>) {
//   const dataErr: IAxioDataError = err.response?.data as IAxioDataError;
//   showToast({ message: dataErr.detail, type: 'error' });
// }

function downloadTxt(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ShowRequestError(err: AxiosError<unknown, unknown>) {
  const dataErr: IAxioDataError = err.response?.data as IAxioDataError;
  // Caso tenha "errors" e não esteja vazio
  if (dataErr?.errors && dataErr.errors.length > 0) {
    const content = dataErr.errors.map((e) => e.message).join('\n\n'); // Linha em branco entre mensagens

    downloadTxt('erros.txt', content);
    showToast({
      message: 'Arquivo erros.txt gerado com as mensagens de erro',
      type: 'error',
    });
    return;
  }

  // Caso tenha "detail"
  if (dataErr?.detail) {
    if (dataErr.detail.length > 300) {
      downloadTxt('erro.txt', dataErr.detail);
      showToast({
        message: 'Arquivo erro.txt gerado com as mensagens de erro',
        type: 'error',
      });
      return;
    } else {
      if (dataErr?.objects) {
        if (dataErr?.objects?.length > 0) {
          showToast({ message: dataErr.objects[0].userMessage, type: 'error' });
          return;
        }
      }
      showToast({ message: dataErr.detail, type: 'error' });
      return;
    }
  }

  if (dataErr?.message) {
    showToast({ message: dataErr.message, type: 'error' });
    return;
  }

  if (dataErr?.response.data.message) {
    showToast({ message: dataErr?.response.data.message, type: 'error' });
    return;
  }

  if (dataErr?.response.data.userMessage) {
    showToast({ message: dataErr?.response.data.userMessage, type: 'error' });
    return;
  }

  // fallback: caso não tenha detail nem errors
  showToast({
    message: 'Erro desconhecido na requisição',
    type: 'error',
  });
}
