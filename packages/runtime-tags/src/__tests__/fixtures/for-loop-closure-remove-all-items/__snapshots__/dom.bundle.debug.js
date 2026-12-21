// template.marko
const $template = "<div><!><div></div></div>";
const $walks = "D%b l";
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	_debug_el_read($scope._["#div/1"]).textContent = $scope._.items.join(", ");
	$items($scope._, []);
}));
const $for_content__setup = $for_content__setup__script;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button>Test</button>", " ", $for_content__setup);
const $items = /*@__PURE__*/ _let("items/2", ($scope) => $for($scope, [$scope.items]));
function $setup($scope) {
	$items($scope, ["hello"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
