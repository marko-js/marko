// template.marko
const $template = "<button id=go>toggle</button><section></section><section></section><aside></aside><aside></aside><div id=a></div><div class=next></div><div class=next></div>";
const $walks = " i";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		if ($scope["Portal:0"] & 1) el.removeAttribute("data-on");
	}
}
function $portal_detach($scope, el) {
	const $mask = $scope["Portal:2"];
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-on");
		$scope["Portal:2"] = 0;
	}
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:3"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
function $portal_detach2($scope, el) {
	const $mask2 = $scope["Portal:4"];
	if ($mask2) {
		if ($mask2 & 1) el.removeAttribute("data-to");
		$scope["Portal:4"] = 0;
	}
}
function $portal_cleanup3($scope) {
	const el = _portal_resolve($scope["Portal:5"]);
	if (el) {
		$portal_detach2($scope, el);
	}
}
const $open__OR__empty = /*@__PURE__*/ _or(10, ($scope) => _portal_with($scope, $scope.empty, (el, fresh) => {
	if (fresh) {
		$scope["BranchScopes:#portal/4"]($scope, el);
	}
	_portal_attr($scope, 2, 1, el, "data-on", $scope.open);
}, 3, $portal_detach));
const $open = /*@__PURE__*/ _let("open/7", ($scope) => {
	_portal_with($scope, "section:empty", (el) => _portal_attr($scope, 0, 1, el, "data-on", $scope.open), 1);
	$open__OR__empty($scope);
});
const $to = /*@__PURE__*/ _let("to/8", ($scope) => _portal_with($scope, $scope.to, (el, fresh) => {
	if (fresh) {
		_portal_move($scope, "BranchScopes:#portal/6", el);
	}
	_portal_attr($scope, 4, 1, el, "data-to", $scope.to);
}, 5, $portal_detach2));
const $empty = /*@__PURE__*/ _let("empty/9", $open__OR__empty);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
	$to($scope, $scope.open ? ".next:empty" : "#a");
}));
function $setup($scope) {
	_portal_with($scope, "section:empty", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		$portal($scope, el);
	}, 1);
	$scope["BranchScopes:#portal/4"] = $portal2;
	_portal_cleanup($scope, $portal_cleanup2);
	$scope["BranchScopes:#portal/6"] = $portal3;
	_portal_cleanup($scope, $portal_cleanup3);
	$open($scope, false);
	$to($scope, "#a");
	$empty($scope, "aside:empty");
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span>static</span>");
const $portal2 = /*@__PURE__*/ _portal("<span>dynamic</span>");
const $portal3 = /*@__PURE__*/ _portal("<span>moved</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " i", $setup);
