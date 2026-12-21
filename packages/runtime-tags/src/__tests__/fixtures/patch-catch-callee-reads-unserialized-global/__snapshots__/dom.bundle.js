// tags/global-label.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.$.label), "label");
const $setup = $setup__$global_label;
var global_label_default = /*@__PURE__*/ _template("b", $template$1, "D l", $setup);

// tags/other-label.marko
const $template = "<u>other</u>";
const $walks = "b";
var other_label_default = /*@__PURE__*/ _template("c", $template, "b");

// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<s> </s>";
const $if_content__setup = /* @__PURE__ */ _fill_global("a19", ($scope) => _text($scope.a, $scope.$.label), "label");
const $catch_content4__setup = ($scope) => $setup($scope.a);
const $catch_content4 = _content$1("a10", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content4__setup);
const $catch_content3__setup = ($scope) => $Label_content__setup($scope.a);
const $catch_content3 = _content$1("a9", $Label_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Label_content__walks), $catch_content3__setup);
const $Label_content__setup = /* @__PURE__ */ _fill_global("a17", ($scope) => _text($scope.a, $scope.$.label), "label");
const $catch_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $catch_content2__input_other = /*@__PURE__*/ _closure_get_setup("a6", 9, ($scope) => $catch_content2__dynamicTag($scope, $scope._.h ? other_label_default : global_label_default), 0, "a15", 0);
const $catch_content2 = _content$1("a5", "<!><!><!>", "b%", $catch_content2__input_other);
const $catch_content__if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__setup);
const $catch_content__input_fail = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => $catch_content__if($scope, $scope._.g ? 0 : 1), 0, "a13", 2);
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__input_fail);
