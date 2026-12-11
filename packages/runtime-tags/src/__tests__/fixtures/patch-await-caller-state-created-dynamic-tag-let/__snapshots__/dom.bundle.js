// tags/show-await.marko
const $inputtag_content__m = /*@__PURE__*/ _fill_let("b3", 2, ($scope) => _text($scope.b, $scope.c));
const $inputtag_content__x = /*@__PURE__*/ _closure_get(6, ($scope) => $inputtag_content__m($scope, $scope._.c), "b2", 0, "b5", 0);
const $inputtag_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$inputtag_content__m($scope, $scope.c + "!");
}));
const $inputtag_content__setup = ($scope) => {
	$inputtag_content__x($scope);
	$inputtag_content__setup__script($scope);
};
const $inputtag_content = /*@__PURE__*/ _content$1("b0", "<button class=m> </button>", " D ", $inputtag_content__setup);
_content_closures_resume($inputtag_content);
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($inputtag_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a3");
const $p = _fill_let("a2", 6, $if_content__p);
