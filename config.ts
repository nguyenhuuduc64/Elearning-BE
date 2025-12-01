/* eslint-disable n/no-process-env */

import path from 'path';
import dotenv from 'dotenv';
import moduleAlias from 'module-alias';

// Chỉ load '.env' ở thư mục root (tùy chọn)
dotenv.config({
  path: path.join(__dirname, '../.env'),  // nếu không có file này cũng không lỗi
});

// Configure moduleAlias
if (__filename.endsWith('js')) {
  moduleAlias.addAlias('@src', __dirname + '/dist');
}
