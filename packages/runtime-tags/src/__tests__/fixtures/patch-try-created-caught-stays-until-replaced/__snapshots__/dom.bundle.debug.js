// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => _text($scope["#text/0"], boom("body"));
const $if_content2__if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = /*@__PURE__*/ _fill_let("__tests__/template.marko_4_open#2/fill", "open/2", ($scope) => $if_content2__if($scope, $scope.open ? 0 : 1));
const $if_content2__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content2__open($scope, !$scope.open);
}));
const $if_content2__setup = ($scope) => {
	$if_content2__open($scope, true);
	$if_content2__setup__script($scope);
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<button>toggle</button><!><!>", " b%", $if_content2__setup);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/6", ($scope) => $try_content__if($scope, $scope._._.input_fail ? 0 : 1), "__tests__/template.marko_2_input_fail#0:4/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_fail#4/subscribers", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/1"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#5/subscribers", 0);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><span> </span>", "b%bD ", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
