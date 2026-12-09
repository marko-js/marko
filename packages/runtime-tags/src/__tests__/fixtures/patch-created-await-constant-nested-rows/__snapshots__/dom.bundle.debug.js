// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $await_content2__count__OR__v__OR__w = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/0"], $scope._._._.count + $scope._.v + $scope.w), "__tests__/template.marko_4_count#1:2_v#3:2_w#2/setup", 2);
const $await_content2__count = /*@__PURE__*/ _closure_get("count/3", $await_content2__count__OR__v__OR__w, "__tests__/template.marko_4_count#1:2/subscribe", ($scope) => $scope._._._);
const $await_content2__setup = ($scope) => {
	$await_content2__count($scope);
	$await_content2__v($scope);
};
const $await_content2__v = /*@__PURE__*/ _closure_get("v/5", $await_content2__count__OR__v__OR__w);
const $await_content2__w = /*@__PURE__*/ _const("w", $await_content2__count__OR__v__OR__w);
const $await_content2__$params = $await_content2__w;
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__i = /*@__PURE__*/ _closure_get("i/4", ($scope) => $await_content__await_promise($scope, resolveAfter($scope._.i * 10, 2)));
const $await_content__setup = ($scope) => {
	$await_content__i($scope);
	$await_content2($scope);
};
const $await_content__v = /*@__PURE__*/ _const("v");
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__i = /*@__PURE__*/ _const("i", ($scope) => $for_content__await_promise($scope, resolveAfter($scope.i, 1)));
const $for_content__$params = $for_content__i;
const $if_content__count__closure = /*@__PURE__*/ _closure($await_content2__count);
const $if_content__count = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_count#2/fill", "count/2", $if_content__count__closure);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__count($scope, 5);
}));
const $if_content__setup = ($scope) => {
	$if_content__count($scope, 1);
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button>set</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
