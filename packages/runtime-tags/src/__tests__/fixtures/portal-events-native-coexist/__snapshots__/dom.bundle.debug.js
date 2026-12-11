// template.marko
const $template = "<div id=box><button id=inner-bubble>Bubble</button><button id=inner-stop>Stop</button></div><!><button id=update-native>Update Native</button><button id=toggle-native>Toggle Native</button><button id=toggle-portal>Toggle Portal</button><output> </output>";
const $walks = " D b l%b b b bD l";
const $if_content__log__script = _script("__tests__/template.marko_1_log#0:8", ($scope) => _portal_with($scope, "#box", (el) => _portal_on($scope, 0, el, "click", function() {
	$log($scope._, [...$scope._.log, "portal"]);
}), 1));
const $if_content__log = /*@__PURE__*/ _if_closure("#text/3", 0, $if_content__log__script);
const $if_content__setup = $if_content__log;
const $log = /*@__PURE__*/ _let("log/8", ($scope) => {
	_text($scope["#text/7"], $scope.log.join(","));
	$if_content__log($scope);
});
const $nativeLabel = /*@__PURE__*/ _let("nativeLabel/9");
const $nativeEnabled__script = _script("__tests__/template.marko_0_nativeEnabled#10", ($scope) => _on($scope["#div/0"], "click", $scope.nativeEnabled ? () => {
	$log($scope, [...$scope.log, `native:${$scope.nativeLabel}`]);
} : null));
const $nativeEnabled = /*@__PURE__*/ _let("nativeEnabled/10", $nativeEnabled__script);
const $if = /*@__PURE__*/ _if("#text/3", 0, 0, $if_content__setup);
const $portalMounted = /*@__PURE__*/ _let("portalMounted/11", ($scope) => $if($scope, $scope.portalMounted ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$log($scope, [...$scope.log, "inner"]);
	});
	_on($scope["#button/2"], "click", function(e) {
		e.stopPropagation();
		$log($scope, [...$scope.log, "stopped"]);
	});
	_on($scope["#button/4"], "click", function() {
		$nativeLabel($scope, "n2");
	});
	_on($scope["#button/5"], "click", function() {
		$nativeEnabled($scope, !$scope.nativeEnabled);
	});
	_on($scope["#button/6"], "click", function() {
		$portalMounted($scope, !$scope.portalMounted);
	});
});
function $setup($scope) {
	$log($scope, []);
	$nativeLabel($scope, "n1");
	$nativeEnabled($scope, true);
	$portalMounted($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
