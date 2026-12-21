// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const $if_content__setup = ($scope) => {
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
};
const $if = /*@__PURE__*/ _if("#text/1", "<script>window.fromBranch = 1<\/script><style>.a { color: red }</style>", " b ", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
