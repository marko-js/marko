// tags/text-area.marko
const $template = "<textarea></textarea><!><!>";
const $walks = " b%c";
const $if_content__input_error$1 = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if_content__setup$1 = ($scope) => {
	$if_content__input_error$1._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g)));
const $input_onKeyDown__script = _script_patch(_filled_id("b0 e"), ($scope) => _on($scope.a, "keydown", $scope.e));
const $input_onKeyDown = /*@__PURE__*/ _const(4, $input_onKeyDown__script);
const $if$1 = /*@__PURE__*/ _if(1, "<span> </span><!><!>", "D l%", $if_content__setup$1);
const $input_error = /*@__PURE__*/ _const(5, ($scope) => {
	$if$1($scope, $scope.f ? 0 : 1);
	$if_content__input_error$1($scope);
});
const $input_actions = /*@__PURE__*/ _const(6, $if_content__input_actions);

// template.marko
const $if_content__$send_getter = /*@__PURE__*/ _hoist(0, "B2");
const $actions_content = _content$1("a2", "<button>send</button>", " ", 0, 0, "B2");
const $if_content__input_error = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_error($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$input_actions($scope.a, attrTag({ content: $actions_content($scope) }));
	$input_onKeyDown($scope.a, $onKeyDown($scope));
};
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));
const $onKeyDown = ($scope) => function() {
	$if_content__$send_getter($scope)().click();
};
_resumed.a0 = $onKeyDown;
