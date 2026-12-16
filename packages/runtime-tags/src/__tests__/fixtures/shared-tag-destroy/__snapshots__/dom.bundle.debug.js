// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
_shared_ready("__tests__/template.marko_1_#shared#0/shared");
const $shared_content__setup__script = _script("__tests__/template.marko_2", ($scope) => onAbort($scope, 0, () => console.log("released")));
const $shared_content__setup = ($scope) => {
	$signalReset($scope, 0);
	$shared_content__setup__script($scope);
};
const $if_content__shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/template.marko_1_#shared#0/shared", 0, "<aside>shared</aside>", 0, $shared_content__setup);
const $if_content__setup = $if_content__shared;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!>", 0, $if_content__setup);
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
