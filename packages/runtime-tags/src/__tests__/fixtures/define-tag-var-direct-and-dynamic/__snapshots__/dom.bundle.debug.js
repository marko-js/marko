// template.marko
const $template = "<!><!><p><!> <!></p><button></button>";
const $walks = "0&b1bD%c%l b";
_dynamic_tag_var_resume("#text/2");
const $Count_content__n = /*@__PURE__*/ _let("n/0", ($scope) => _return($scope, { n: $scope.n }));
const $Count_content__setup = ($scope) => $Count_content__n($scope, 1);
const $Count_content = _content_resume("__tests__/template.marko/content#2", 0, 0, /*@__PURE__*/ _debug_return_setup($Count_content__setup));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", 0, ($_) => $b);
const $Count__OR__on = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.on && $scope.Count));
const $Count = /*@__PURE__*/ _const("Count", $Count__OR__on);
const $on = /*@__PURE__*/ _let("on/8", $Count__OR__on);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/6"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$Count_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $a);
	$Count($scope, { content: $Count_content($scope) });
	$on($scope, true);
	$setup__script($scope);
}
const $a = ($scope, a) => _text($scope["#text/4"], String(a && a.n));
const $b = _var_resume("__tests__/template.marko/var/b#0", ($scope, b) => _text($scope["#text/5"], String(b && b.n)));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
