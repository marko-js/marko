// tags/badge.marko
const $template = "<i> </i>";
const $input_user_name = ($scope, input_user_name) => _text($scope.a, input_user_name);
const $input_user = ($scope, input_user) => $input_user_name($scope, input_user?.name);

// template.marko
const $inputwideWidemain_content__input_user = /*@__PURE__*/ _closure_get_setup("a3", 19, ($scope) => $input_user($scope.a, $scope._.g), 0, "a7", 0);
const $inputwideWidemain_content__setup = ($scope) => {
	$inputwideWidemain_content__input_user($scope);
	$inputwideWidemain_content__input_owner($scope);
	$inputwideWidemain_content__input_editor($scope);
	$inputwideWidemain_content__input_author($scope);
};
const $inputwideWidemain_content__input_owner = /*@__PURE__*/ _closure_get_setup("a4", 20, ($scope) => $input_user($scope.b, $scope._.h), 0, "a8", 0);
const $inputwideWidemain_content__input_editor = /*@__PURE__*/ _closure_get_setup("a5", 21, ($scope) => $input_user($scope.c, $scope._.i), 0, "a9", 0);
const $inputwideWidemain_content__input_author = /*@__PURE__*/ _closure_get_setup("a6", 22, ($scope) => $input_user($scope.d, $scope._.j), 0, "a10", 0);
const $inputwideWidemain_content = /*@__PURE__*/ _content$1("a2", /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `${_w0}${_w1}${_w2}${_w3}`)($template, $template, $template, $template), /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `/${_w0}&/${_w1}&/${_w2}&/${_w3}&`)("D l", "D l", "D l", "D l"), $inputwideWidemain_content__setup);
_content_closures_resume($inputwideWidemain_content);
const $shown = _let(18, ($scope) => _text($scope.c, $scope.s));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$shown($scope, $scope.k + $scope.m + $scope.o + $scope.r());
}));
const $readAuthor = ($scope) => function() {
	return $scope.q;
};
_resumed[_filled_id("a0 q")] = $readAuthor;
