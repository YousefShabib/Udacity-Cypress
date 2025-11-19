import gulp from "gulp";
import shell from "gulp-shell";

//parcel
gulp.task('serve', shell.task("parcel index.html"));

//Mocha
gulp.task('test', shell.task("mocha"));

// Cypress
gulp.task("cypress", shell.task(["npx cypress run"]));

//default task
gulp.task('default', gulp.series('serve'));

gulp.task('e2e', shell.task(['npx cypress run']));

//build
gulp.task('build', shell.task('parcel build index.html --public-url ./'));

