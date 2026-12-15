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
function $portal_detach($scope, el) {
	_portal_class_cleanup($scope, 1, el);
	_portal_style_cleanup($scope, 2, el);
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:3"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $if_content__on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "x", $scope._.on));
	_portal_commit($scope, () => _portal_attr($scope, 0, 2, document.body, "data-x", $scope._.on && "yes"));
	_portal_commit($scope, () => _portal_style_item($scope, 0, 4, document.body, "--y", $scope._.on && "1"));
});
const $if_content__setup = ($scope) => {
	$if_content__on._($scope);
	$if_content__names._($scope);
	$if_content__css._($scope);
	$if_content__to._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
	_portal_cleanup($scope, $portal_cleanup2);
};
const $if_content__names__OR__css__OR__to = /*@__PURE__*/ _or(2, ($scope) => _portal_with($scope, $scope._.to, (el) => {
	_portal_class($scope, 1, el, $scope._.names);
	_portal_style($scope, 2, el, $scope._.css);
}, 3, $portal_detach), 2);
const $if_content__names = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__names__OR__css__OR__to);
const $if_content__css = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__names__OR__css__OR__to);
const $if_content__to = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__names__OR__css__OR__to);
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $on = /*@__PURE__*/ _let("on/4", $if_content__on);
const $names = /*@__PURE__*/ _let("names/5", $if_content__names);
const $css = /*@__PURE__*/ _let("css/6", $if_content__css);
const $to = /*@__PURE__*/ _let("to/7", $if_content__to);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$on($scope, !$scope.on);
		$to($scope, $scope.on ? "#show" : "#on");
		$names($scope, $scope.on ? "active" : "");
		$css($scope, $scope.on ? "color:red" : "");
	});
	_on($scope["#button/2"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$show($scope, true);
	$on($scope, false);
	$names($scope, "  ");
	$css($scope, "color:; ;; --none: ");
	$to($scope, "#on");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
