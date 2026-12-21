// template.marko
const $template = "<!><!><i> </i>";
const $walks = "b%/&bD l";
const $load_Lazy_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/lazy.marko", /*@__PURE__*/ _load_event_trigger("click", "body"));
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Lazy_trigger(($_) => import("./v:lazy.marko.setup.mjs")));
function $setup($scope) {
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
}
const $input_other = ($scope, input_other) => _text($scope["#text/2"], input_other);
const $input = ($scope, input) => $input_other($scope, input.other);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// lazy.marko
const $template = "";
const $walks = "";
const $theme2__script = _script_patch(_filled_id("__tests__/lazy.marko/effect/theme#1 theme"), ($scope) => {
	globalThis.themeRuns = (globalThis.themeRuns || 0) + 1;
	console.log($scope.theme());
});
const $theme2 = /*@__PURE__*/ _const("theme", $theme2__script);
const $setup__$global_theme = /*@__PURE__*/ _fill_global("__tests__/lazy.marko/global/$global_theme#2", ($scope) => $theme2($scope, $theme($scope)), "theme");
const $setup = $setup__$global_theme;
const $theme = _bind_global("__tests__/lazy.marko/fn/$theme#0", ($scope) => function() {
	return $scope.$global.theme;
}, "theme");
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", "", "", $setup);

// v:lazy.marko.setup.js
const _ = [
	"",
	"",
	$setup
];
