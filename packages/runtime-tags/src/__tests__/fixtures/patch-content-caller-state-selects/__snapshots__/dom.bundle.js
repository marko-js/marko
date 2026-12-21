// tags/text-area.marko
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("b1", 9, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "b7", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__if($scope, $scope._.g ? 0 : 1)));
const $input_onKeyDown__script = _script_patch(_filled_id("b0 e"), ($scope) => _on($scope.a, "keydown", $scope.e));
const $if = /*@__PURE__*/ _if(1, "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("b2", 7, ($scope) => $if($scope, $scope.f || $scope.g ? 0 : 1));
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const(6, ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});

// template.marko
const $send_getter = /*@__PURE__*/ _hoist(0, "B1");
const $actions_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$error($scope._, $scope._.g ? void 0 : "bad");
}));
const $actions_content = _content$1("a1", "<button>send</button>", " ", $actions_content__setup, 0, "B1");
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $input_error($scope.a, $scope.g)));
const $onKeyDown = ($scope) => function() {
	$send_getter($scope)().click();
};
_resumed.a0 = $onKeyDown;
