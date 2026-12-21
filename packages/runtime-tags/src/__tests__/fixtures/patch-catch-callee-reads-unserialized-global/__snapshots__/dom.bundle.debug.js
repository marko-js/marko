// tags/global-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/global-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$2 = $setup__$global_label;
var global_label_default = /*@__PURE__*/ _template("__tests__/tags/global-label.marko", $template$2, "D l", $setup$2);

// tags/other-label.marko
const $template$1 = "<u>other</u>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var other_label_default = /*@__PURE__*/ _template("__tests__/tags/other-label.marko", $template$1, "b");

// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<s> </s>";
const $template = "<!><!><!><!><!><!>";
const $walks = "b%b%b%b%c";
function boom() {
	throw new Error("boom");
}
const $if_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#19", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $if_content__setup = $if_content__setup__$global_label;
const $catch_content4__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $catch_content4 = _content_resume("__tests__/template.marko/content#10", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content4__setup);
const $catch_content3__setup = ($scope) => $Label_content__setup($scope["#childScope/0"]);
const $catch_content3 = _content_resume("__tests__/template.marko/content#9", $Label_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Label_content__walks), $catch_content3__setup);
const $Label_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#17", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $Label_content__setup = $Label_content__setup__$global_label;
const $try_content4__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#7", "input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content4__setup = $try_content4__input_fail;
const $catch_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $catch_content2__input_other = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_other#6", "input_other/9", ($scope) => $catch_content2__dynamicTag($scope, $scope._.input_other ? other_label_default : global_label_default), 0, "__tests__/template.marko/subscribers/input_other#15", 0);
const $catch_content2__setup = $catch_content2__input_other;
const $catch_content2 = _content_resume("__tests__/template.marko/content#5", "<!><!><!>", "b%", $catch_content2__setup);
const $try_content3__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#4", "input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content3__setup = $try_content3__input_fail;
const $catch_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $catch_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#3", "input_fail/8", ($scope) => $catch_content__if($scope, $scope._.input_fail ? 0 : 1), 0, "__tests__/template.marko/subscribers/input_fail#13", 2);
const $catch_content__setup = $catch_content__input_fail;
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<!><!><!>", "b%", $catch_content__setup);
const $try_content2__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#1", "input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content2__setup = $try_content2__input_fail;
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content__setup = $try_content__input_fail;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content4);
const $try2 = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content3);
const $try3 = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content3__setup, 0, $catch_content);
const $try4 = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content4__setup, 0, $catch_content2);
function $setup($scope) {
	$try($scope);
	$try2($scope);
	$try3($scope);
	$try4($scope);
}
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_other($scope, input.other);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail, $try_content2__input_fail, $catch_content__input_fail, $try_content3__input_fail, $try_content4__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_other__closure = /*@__PURE__*/ _closure($catch_content2__input_other);
const $input_other = /*@__PURE__*/ _const("input_other", $input_other__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
