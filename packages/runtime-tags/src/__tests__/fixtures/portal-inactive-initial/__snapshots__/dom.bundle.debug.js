// template.marko
const $template = "<!><!><button id=on>On</button><button id=show>Show</button>";
const $walks = "b%b b b";
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("x");
		if ($mask & 2) el.removeAttribute("data-x");
		if ($mask & 4) el.style.removeProperty("--y");
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "x", $scope._.on));
	_portal_commit($scope, () => _portal_attr($scope, 0, 2, document.body, "data-x", $scope._.on && "yes"));
	_portal_commit($scope, () => _portal_style_item($scope, 0, 4, document.body, "--y", $scope._.on && "1"));
});
const $if_content__setup = ($scope) => {
	$if_content__on._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
};
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $on = /*@__PURE__*/ _let("on/4", $if_content__on);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$on($scope, !$scope.on);
	});
	_on($scope["#button/2"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$show($scope, true);
	$on($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
