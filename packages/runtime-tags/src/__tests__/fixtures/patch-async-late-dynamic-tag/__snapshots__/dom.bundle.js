// tags/frame.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d), "b0");
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_content);
const $open = _fill_let("b1", 4, ($scope) => $if($scope, $scope.e ? 0 : 1));

// template.marko
const $await_content2__$params = ($scope, w) => _text($scope.a, w);
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content2 = /*@__PURE__*/ _await_content(0, "<b> </b>", "D ");
const $frame_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $frame_content__input_q = /*@__PURE__*/ _closure_get(9, ($scope) => $frame_content__await_promise($scope, $scope._.h), "a2", 0, "a6", 0);
const $frame_content__setup = ($scope) => {
	$frame_content__input_q($scope);
	$await_content2($scope);
};
const $frame_content = _content$1("a3", "<!><!><!>", "b%", $frame_content__setup);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $inputas_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $inputas_content__input_p = /*@__PURE__*/ _closure_get(8, ($scope) => $inputas_content__await_promise($scope, $scope._.g), "a1", 0, "a5", 0);
const $inputas_content__setup = ($scope) => {
	$inputas_content__input_p($scope);
	$await_content($scope);
};
const $inputas_content = /*@__PURE__*/ _content$1("a0", "<!><!><!>", "b%", $inputas_content__setup);
_content_closures_resume($inputas_content);
const $setup__script = _script("a4", ($scope) => _on($scope.c, "click", function() {}));
