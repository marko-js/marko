// template.marko
const $template = "<button class=fail>fail</button><!><!>";
const $walks = " b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content__setup = ($scope) => _text($scope["#text/0"], boom("catch"));
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<i>caught <!></i>", "Db%", $catch_content__setup);
const $try_content__fail = /*@__PURE__*/ _closure_get("fail/3", ($scope) => _text($scope["#text/1"], $scope._.fail ? boom("body") : "ok"), 0, "__tests__/template.marko/subscribe/fail#2");
const $try_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.handler = "ran";
}));
const $try_content__setup = ($scope) => {
	$try_content__fail($scope);
	$try_content__setup__script($scope);
};
const $fail__closure = /*@__PURE__*/ _closure($try_content__fail);
const $fail = /*@__PURE__*/ _let("fail/2", $fail__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<button class=inner>inner</button><span> </span>", " bD ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$fail($scope, true);
}));
function $setup($scope) {
	$fail($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
