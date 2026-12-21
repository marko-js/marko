// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $inputas_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $inputas_content__input_p = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => $inputas_content__await_promise($scope, $scope._.f), 0, "a3", 0);
const $inputas_content__setup = ($scope) => {
	$inputas_content__input_p($scope);
	$await_content($scope);
};
const $inputas_content = /*@__PURE__*/ _content$1("a1", "<!><!><!>", "b%", $inputas_content__setup);
_content_closures_resume($inputas_content);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {}));
