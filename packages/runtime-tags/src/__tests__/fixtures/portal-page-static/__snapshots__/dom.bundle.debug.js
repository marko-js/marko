// template.marko
const $template = "<html><head><title>Portal</title></head><body><button> </button><!></body></html>";
const $walks = "DbD D l%m";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("ready");
}
const $portal_content2__setup = ($scope) => _text($scope["#text/0"], $scope._["#LoopKey"]);
const $for_content__portal = /*@__PURE__*/ _portal("<span> </span>", "D ", $portal_content2__setup);
const $for_content__setup = ($scope) => $for_content__portal($scope, document.body);
const $count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/1"], $scope.count));
const $for = /*@__PURE__*/ _for_until_unkeyed("#text/2", 0, 0, $for_content__setup);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "ready");
	$portal($scope, document.body);
	$count($scope, 0);
	$for($scope, [3]);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span>Static</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
