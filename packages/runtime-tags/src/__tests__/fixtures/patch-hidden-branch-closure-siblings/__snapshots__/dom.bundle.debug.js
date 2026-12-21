// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
const $if_content4__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#6", 1);
const $if_content4__setup = $if_content4__input_label;
const $if_content3__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content4__setup);
const $if_content3__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open2#8", /*@__PURE__*/ _fill_let("open2/2", ($scope) => $if_content3__if($scope, $scope.open2 ? 0 : 1)));
const $if_content3__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content3__open($scope, !$scope.open2);
}));
const $if_content3__setup = ($scope) => {
	$if_content3__open($scope, false);
	$if_content3__setup__script($scope);
};
const $if_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#6", 0);
const $if_content2__setup = $if_content2__input_label;
const $if_content__if = /*@__PURE__*/ _if("#text/1", "<span> </span>", "D ", $if_content2__setup);
const $if_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__open($scope, !$scope.open);
}));
const $if_content__setup = ($scope) => {
	$if_content__open($scope, true);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button class=a>a</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/1", "<button class=b>b</button><!><!>", " b%", $if_content3__setup);
const $input_other = ($scope, input_other) => $if2($scope, input_other ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_other($scope, input.other);
};
const $input_label__closure = /*@__PURE__*/ _closure($if_content2__input_label, $if_content4__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
