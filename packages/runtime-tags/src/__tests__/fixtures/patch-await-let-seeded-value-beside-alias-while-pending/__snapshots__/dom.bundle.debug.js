// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__x = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.x), "__tests__/template.marko_5_x#3:5/setup");
const $if_content2__setup = ($scope) => {
	$if_content2__x._($scope);
	$if_content2__Y._($scope);
};
const $if_content2__Y = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.Y), "__tests__/template.marko_5_Y#3:6/setup");
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "<em>loading</em>");
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<i> </i><b> </b>", "D lD ", $if_content2__setup);
const $await_content__on = /*@__PURE__*/ _closure_get("on/8", ($scope) => $await_content__if($scope, $scope._._._.on ? 0 : 1), ($scope) => $scope._._._);
const $await_content__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#button/1"], "click", function() {
	$await_content__flip($scope, false);
}));
const $await_content__setup = ($scope) => {
	$await_content__on($scope);
	$await_content__setup__script($scope);
};
const $await_content__Y = /*@__PURE__*/ _const("Y", $if_content2__Y);
const $await_content__x__OR__n = /*@__PURE__*/ _or(7, ($scope) => $await_content__Y($scope, $scope.x + $scope.flip));
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$await_content__x__OR__n($scope);
	$if_content2__x($scope);
});
const $await_content__flip = /*@__PURE__*/ _fill_let("__tests__/template.marko_3_flip#4/fill", "flip/4", ($scope) => {
	$await_content__x($scope, $scope.flip ? "X" : "x");
	$await_content__x__OR__n($scope);
});
const $await_content__$params = ($scope, start) => $await_content__flip($scope, start);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><button>flip</button>", "b%b ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_start = /*@__PURE__*/ _closure_get("input_start/7", ($scope) => $if_content__await_promise($scope, $scope._._.input_start), "__tests__/template.marko_2_input_start#0:4/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_start#4/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_start($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#section/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/6", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:3/subscribe");
const $try_content__setup = $try_content__input_show;
const $on = /*@__PURE__*/ _const("on");
const $try = /*@__PURE__*/ _try("#text/0", "<section></section>", " ", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$on($scope, true);
	$try($scope);
}
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_start__closure = /*@__PURE__*/ _closure($if_content__input_start);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
