// tags/badge.marko
const $template = "<i> </i>";
const $input_user_name = ($scope, input_user_name) => _text($scope.a, input_user_name);
const $input_user = ($scope, input_user) => $input_user_name($scope, input_user?.name);

// template.marko
const $inputwideWidemain_content__input_user = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => $input_user($scope.a, $scope._.f), 0, "a4", 0);
const $inputwideWidemain_content = /*@__PURE__*/ _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $inputwideWidemain_content__input_user);
_content_closures_resume($inputwideWidemain_content);
const $items = _fill("a3", /*@__PURE__*/ _let(7));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$scope.h.then(console.log);
}));
