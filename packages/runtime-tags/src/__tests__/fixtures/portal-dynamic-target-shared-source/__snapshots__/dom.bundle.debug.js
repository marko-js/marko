// template.marko
const $template = "<div id=a></div><div id=b></div><button id=swap>swap</button>";
const $walks = "c b";
function $portal_detach($scope, el) {
	const $mask = $scope["Portal:1"];
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-mode");
		$scope["Portal:1"] = 0;
	}
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:2"]);
	if (el) {
		$portal_detach($scope, el);
		_portal_class_cleanup($scope, 0, el);
	}
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_detach2($scope, el) {
	const $mask2 = $scope["Portal:3"];
	if ($mask2) {
		if ($mask2 & 1) el.removeAttribute("data-t");
		$scope["Portal:3"] = 0;
	}
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:4"]);
	if (el) {
		$portal_detach2($scope, el);
	}
}
_script("__tests__/template.marko_0_#portal_resume#3/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $portal_content2__target = /*@__PURE__*/ _closure_get("target/9", ($scope) => _text($scope["#text/0"], $scope._.target), 0, "__tests__/template.marko_2_target#0:6/subscribe");
const $portal_content2__setup = $portal_content2__target;
const $portal_content__mode = /*@__PURE__*/ _closure_get("mode/8", ($scope) => _text($scope["#text/0"], $scope._.mode), 0, "__tests__/template.marko_1_mode#0:5/subscribe");
const $portal_content__setup = $portal_content__mode;
const $portal_target2 = /*@__PURE__*/ _const("$portal_target", ($scope) => _portal_with($scope, $scope.$portal_target, (el) => $portal($scope, el)));
const $mode__OR__$portal_target = ($scope) => _portal_with($scope, $scope.$portal_target, (el) => {
	const $prev = _portal_resolve($scope["Portal:2"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:2"] = el;
	}
	_portal_attr($scope, 1, 1, el, "data-mode", $scope.mode);
	_portal_class($scope, 0, el, `in-${$scope.mode}`, $prev);
});
const $mode__closure = /*@__PURE__*/ _closure($portal_content__mode);
const $mode = /*@__PURE__*/ _let("mode/5", ($scope) => {
	$portal_target2($scope, `#${$scope.mode}`);
	$mode__OR__$portal_target($scope);
	$mode__closure($scope);
});
const $target__closure = /*@__PURE__*/ _closure($portal_content2__target);
const $target = /*@__PURE__*/ _let("target/6", ($scope) => {
	_portal_with($scope, $scope.target, (el) => $portal2($scope, el));
	_portal_with($scope, $scope.target, (el) => {
		const $prev2 = _portal_resolve($scope["Portal:4"]);
		if ($prev2 !== el) {
			if ($prev2) $portal_detach2($scope, $prev2);
			$scope["Portal:4"] = el;
		}
		_portal_attr($scope, 3, 1, el, "data-t", $scope.target);
	});
	$target__closure($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$mode($scope, $scope.mode === "a" ? "b" : "a");
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_cleanup($scope, $portal_cleanup2);
	$mode($scope, "a");
	$target($scope, "#a");
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("#portal/2", "<span class=tpl-body> </span>", "D ", $portal_content__setup);
const $portal2 = /*@__PURE__*/ _portal("#portal/4", "<span class=ident-body> </span>", "D ", $portal_content2__setup);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "c b", $setup);
