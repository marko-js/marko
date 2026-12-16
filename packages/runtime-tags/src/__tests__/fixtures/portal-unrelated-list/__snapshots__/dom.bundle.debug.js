// template.marko
const $template = "<button>clear</button><ul></ul>";
const $walks = " b b";
const $for_content__$params = ($scope, i) => _text($scope["#text/0"], i);
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/1", "<li> </li>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let("open/3", ($scope) => $for($scope, [$scope.open ? [1, 2] : []]));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, false);
}));
function $setup($scope) {
	$portal($scope, document.body);
	$open($scope, true);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<aside>unrelated</aside>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
