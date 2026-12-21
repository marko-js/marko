// tags/panel.marko
function len(data) {
	return data.label.length;
}
const $if_content__input_data = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, len($scope._.e))));
const $if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__input_data);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);

// template.marko
const $catch_content = _content$1("a3", "caught");
const $try_content__open = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => $input_open($scope.a, $scope._.f));
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__open)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
