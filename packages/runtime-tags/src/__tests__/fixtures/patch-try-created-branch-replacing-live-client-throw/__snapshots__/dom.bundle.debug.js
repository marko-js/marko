// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => _text($scope["#text/0"], boom("branch"));
const $if_content2__if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#8", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if_content2__if($scope, $scope.open ? 0 : 1)));
const $if_content2__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content2__open($scope, !$scope.open);
}));
const $if_content2__setup = ($scope) => {
	$if_content2__open($scope, true);
	$if_content2__setup__script($scope);
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<b> </b>", "D ", 0, $catch_content__$params);
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#6", 0);
const $if_content__setup = $if_content__input_label;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<button>toggle</button><!><!>", " b%", $if_content2__setup, "<span>off</span>");
const $try_content__if2 = /*@__PURE__*/ _if("#text/1", "<em> </em>", "D ", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#0", "input_show/5", ($scope) => {
	$try_content__if($scope, $scope._.input_show ? 0 : 1);
	$try_content__if2($scope, $scope._.input_show ? 0 : 1);
});
const $try_content__setup = $try_content__input_show;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
