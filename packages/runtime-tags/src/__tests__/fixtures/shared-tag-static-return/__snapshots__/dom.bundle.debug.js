// tags/theme.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $shared_content__theme = /*@__PURE__*/ _const("theme", ($scope) => _return($scope, $scope.theme));
const $shared_content__setup = ($scope) => $shared_content__theme($scope, { name: "dark" });
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/theme.marko_0_#shared#1/shared", ($_) => $theme, 0, 0, $shared_content__setup);
const $theme = _shared_var_resume("__tests__/tags/theme.marko_0_theme#3/var", ($scope, theme) => _text($scope["#text/0"], theme?.name), "#shared/1");
const $setup$1 = $shared;
var theme_default = /*@__PURE__*/ _template("__tests__/tags/theme.marko", $template$1, "D l", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button>show</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)("D l");
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
