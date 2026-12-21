// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__out = /*@__PURE__*/ _register("__tests__/template.marko/setup/out#12", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content2__setup = $if_content2__out;
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "<em>loading</em>");
const $await_content__out = /*@__PURE__*/ _const("out", $if_content2__out);
const $await_content__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/m+a#10", 9, ($scope) => $await_content__out($scope, $scope.m + $scope.a));
const $await_content__a = /*@__PURE__*/ _const("a", $await_content__m__OR__a);
const $await_content__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#3", "input_a/9", ($scope) => $await_content__a($scope, $scope._._._.input_a + ""), ($scope) => $scope._._._, "__tests__/template.marko/subscribers/input_a#9", 0);
const $await_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$await_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $await_content__setup = ($scope) => {
	$await_content__input_a($scope);
	$await_content__on($scope);
	$await_content__setup__script($scope);
};
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content2__setup);
const $await_content__on = /*@__PURE__*/ _closure_get("on/10", ($scope) => $await_content__if($scope, $scope._._._.on ? 0 : 1), ($scope) => $scope._._._);
const $await_content__m = /*@__PURE__*/ _const("m", $await_content__m__OR__a);
const $await_content__k__OR__v = ($scope) => $await_content__m($scope, $scope.v ? $scope.k : "x");
const $await_content__obj = _let("obj/4", ($scope) => {
	$await_content__k($scope, $scope.obj.k);
	$await_content__v($scope, $scope.obj.v);
	$await_content__k__OR__v($scope);
});
const $await_content__k = /*@__PURE__*/ _const("k");
const $await_content__v = /*@__PURE__*/ _const("v");
const $await_content__$params = ($scope, o) => $await_content__obj($scope, o);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><button>flip</button>", "b%b ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_o = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_o#1", "input_o/8", ($scope) => $if_content__await_promise($scope, $scope._._.input_o), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_o#7", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_o($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#section/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#0", "input_show/7", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1));
const $try_content__setup = $try_content__input_show;
const $on = /*@__PURE__*/ _const("on");
const $try = /*@__PURE__*/ _try("#text/0", "<section></section>", " ", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$on($scope, true);
	$try($scope);
}
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_o__closure = /*@__PURE__*/ _closure($if_content__input_o);
const $input_o = /*@__PURE__*/ _const("input_o", $input_o__closure);
const $input_a__closure = /*@__PURE__*/ _closure($await_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
