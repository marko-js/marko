// template.marko
const $fn = ($scope) => () => {
	document.title = $scope.e;
};
_bind_resume("a0 e", $fn);
