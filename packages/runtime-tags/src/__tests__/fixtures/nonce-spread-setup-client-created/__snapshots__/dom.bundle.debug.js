// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const attrs = { "data-x": "x" };
const ownAttrs = { nonce: "own" };
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_attrs_script($scope, "#style/0");
	_attrs_script($scope, "#style/1");
});
const $if_content__setup = ($scope) => {
	_attrs($scope, "#style/0", {
		nonce: $scope.$global.cspNonce,
		...attrs
	});
	_attrs($scope, "#style/1", {
		nonce: $scope.$global.cspNonce,
		...ownAttrs
	});
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<style>.f { color: olive }</style><style>.g { color: navy }</style>", " b ", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
