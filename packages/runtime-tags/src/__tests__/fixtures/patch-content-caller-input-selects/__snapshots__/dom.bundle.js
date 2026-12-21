// tags/text-area.marko
const $if_content__input_error = /*@__PURE__*/ _register("c1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.d)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("c2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(0, "<span> </span><!><!>", "D l%", $if_content__setup);
const $input_error$1 = /*@__PURE__*/ _const(3, ($scope) => {
	$if($scope, $scope.d ? 0 : 1);
	$if_content__input_error($scope);
});

// tags/field.marko
const $send_getter = /*@__PURE__*/ _hoist(0, "B1");
const $actions_content = _content$1("b1", "<button>send</button>", " ", 0, 0, "B1");
const $setup__script$1 = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$send_getter($scope)().textContent += "!";
}));
const $input_error = ($scope, input_error) => $input_error$1($scope.a, input_error);

// template.marko
const $error = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_error($scope.a, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$error($scope, $scope.g ? void 0 : "client");
}));
