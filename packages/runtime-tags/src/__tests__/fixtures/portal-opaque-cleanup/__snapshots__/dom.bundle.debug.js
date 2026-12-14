// template.marko
const $template = "<button id=toggle>toggle</button><button id=update>update</button><!><!>";
const $walks = " b b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	if ($scope["Portal:1"] & 1) _attr_class_names(el, "one two", 0);
	_portal_style_cleanup($scope, 0, el);
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__open = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _portal_commit($scope, () => _portal_class_item($scope, 1, 1, document.body, "one two", $scope._.open)));
const $if_content__setup = ($scope) => {
	$if_content__open._($scope);
	$if_content__style._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
};
const $if_content__style = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _portal_commit($scope, () => _portal_style($scope, 0, document.body, $scope._.style)));
const $if = /*@__PURE__*/ _if("#text/2", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/3", ($scope) => {
	$if($scope, $scope.open ? 0 : 1);
	$if_content__open($scope);
});
const $style = /*@__PURE__*/ _let("style/4", $if_content__style);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/1"], "click", function() {
		$style($scope, "color:blue;--x:1");
	});
});
function $setup($scope) {
	$open($scope, true);
	$style($scope, "color:red;--x:1");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
