// template.marko
const $Wrap_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $Wrap_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($Wrap_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($Wrap_content__walks);
const $Wrap_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_open($scope["#childScope/0"], true);
	$input_fmt($scope["#childScope/0"], $fmt);
};
const $Wrap_content__show = ($scope, show) => $input_show$1($scope["#childScope/0"], show);
const $Wrap_content__label = ($scope, label) => $input_label$1($scope["#childScope/0"], label);
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__$temp($scope, $params2[0]);
const $Wrap_content__$temp = ($scope, $temp) => {
	$Wrap_content__show($scope, $temp.show);
	$Wrap_content__label($scope, $temp.label);
};
function $setup($scope) {
	$Wrap_content__setup($scope["#childScope/0"]);
}
const $input_show = ($scope, input_show) => $Wrap_content__show($scope["#childScope/0"], input_show);
const $input_label = ($scope, input_label) => $Wrap_content__label($scope["#childScope/0"], input_label);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
function $fmt(s) {
	return s + "!";
}
_resumed["__tests__/template.marko/fn/$fmt#0"] = $fmt;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/card.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button class=toggle>toggle</button>";
const $walks = "b%b%b b";
const $if_content3__fmt__OR__label = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/fmt+label#12", 1, ($scope) => _text($scope["#text/0"], $scope._.fmt($scope._.label)));
const $if_content3__fmt = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/fmt#10", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content3__fmt__OR__label));
const $if_content3__setup = ($scope) => {
	$if_content3__fmt._($scope);
	$if_content3__label._($scope);
};
const $if_content3__label = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/label#11", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content3__fmt__OR__label));
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content3__setup);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__tag_input_fmt = /*@__PURE__*/ _const("fmt", $if_content3__fmt);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const("label", $if_content3__label);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__isOpen($scope, $temp.isOpen);
	$Panel_content__tag_input_fmt($scope, $temp.fmt);
	$Panel_content__tag_input_label($scope, $temp.label);
};
const $if_content2__input_label = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_label#8", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.input_label)));
const $if_content2__setup = $if_content2__input_label;
const $if_content__input_open = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_open#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__isOpen($scope["#childScope/0"], $scope._.input_open)));
const $if_content__setup = ($scope) => {
	$if_content__input_open._($scope);
	$if_content__input_fmt._($scope);
	$if_content__input_label._($scope);
};
const $if_content__input_fmt = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_fmt#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__tag_input_fmt($scope["#childScope/0"], $scope._.input_fmt)));
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_label#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__tag_input_label($scope["#childScope/0"], $scope._.input_label)));
const $if2 = /*@__PURE__*/ _if("#text/1", "<b> </b>", "D ", $if_content2__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/9", ($scope) => $if2($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_label__script = _script_patch(_filled_id("__tests__/tags/card.marko/effect/input_label#1 input_label"), ($scope) => console.log("label", $scope.input_label));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$if_content__input_label($scope);
	$if_content2__input_label($scope);
	$input_label__script($scope);
});
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_open($scope, input.open);
	$input_fmt($scope, input.fmt);
	$input_label($scope, input.label);
};
const $input_open = /*@__PURE__*/ _const("input_open", $if_content__input_open);
const $input_fmt = /*@__PURE__*/ _const("input_fmt", $if_content__input_fmt);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template, $walks, $setup, $input);
