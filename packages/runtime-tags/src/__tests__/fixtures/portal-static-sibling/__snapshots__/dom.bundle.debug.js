// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<html><body>${_w0}<!></body></html>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `E/${_w0}&%/&m`)($walks$1);
const $load_Footer_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/footer.marko", /*@__PURE__*/ _load_idle_trigger());
let $load_Footer_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Footer_trigger(($_) => import("./v:footer.marko.setup.mjs")));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$load_Footer_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/list-footer.marko
const $template$1 = "";
const $walks$1 = "";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("extra");
	}
}
_script("__tests__/tags/list-footer.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal = /*@__PURE__*/ _portal("<b>after</b>");
function $setup$1($scope) {
	_portal_with($scope, "#list", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(el, "extra");
		$portal($scope, el);
	}, 0);
}
var list_footer_default = /*@__PURE__*/ _template("__tests__/tags/list-footer.marko", "", "", $setup$1);

// footer.marko
const $template = "";
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var footer_default = /*@__PURE__*/ _template("__tests__/footer.marko", $template, $walks, $setup);

// tags/todo-list.marko
const $template = "<button>toggle</button><div id=list></div>";
const $walks = " b b";
const $for_content__$params = ($scope, i) => _text($scope["#text/0"], i);
const $for = /*@__PURE__*/ _for_of_unkeyed("#div/1", "<p> </p>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let("open/2", ($scope) => {
	_attr_class($scope["#div/1"], $scope.open ? "open" : "closed");
	$for($scope, [$scope.open ? [1, 2] : []]);
});
const $setup__script = _script("__tests__/tags/todo-list.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var todo_list_default = /*@__PURE__*/ _template("__tests__/tags/todo-list.marko", $template, $walks, $setup);

// v:footer.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
