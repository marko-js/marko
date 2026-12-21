// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $for_content__unit__$global_brand = /*@__PURE__*/ _fill_global_for("__tests__/template.marko/global/$global_brand#5", "#text/0", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope._.unit)), "brand");
const $for_content__unit = /*@__PURE__*/ _for_closure("#text/0", $for_content__unit__$global_brand, 5);
const $for_content__setup = $for_content__unit;
const $catch_content__unit = /*@__PURE__*/ _const("unit");
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<em> </em>", "D ", $for_content__setup);
const $catch_content__setup = ($scope) => {
	$catch_content__unit($scope, "km");
	$catch_content__for($scope, [[1, 2]]);
};
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__input_late = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_late#1", "input_late/4", ($scope) => _text($scope["#text/0"], $scope._.input_late ? boom("late") : "ok"));
const $try_content__setup = $try_content__input_late;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => document.body.dataset.ready = "1");
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_late($scope, input.late);
const $input_late__closure = /*@__PURE__*/ _closure($try_content__input_late);
const $input_late = /*@__PURE__*/ _const("input_late", $input_late__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
