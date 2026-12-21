// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const $catch_content = _content_resume("__tests__/template.marko/content#1", "caught");
const $try_content__setup = ($scope) => {
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<script>window.fromTry = 1<\/script><style>.c { color: green }</style>", " b ", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
