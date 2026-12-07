// template.marko
const $template = "<button>fail</button><!><!>";
const $walks = " b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content2__setup = ($scope) => _text($scope["#text/0"], boom("catch"));
const $catch_content2 = _content_resume("__tests__/template.marko_4*content", "<i>inner</i> ", "b ", $catch_content2__setup);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__fail = /*@__PURE__*/ _closure_get("fail/3", ($scope) => _text($scope["#text/0"], $scope._._.fail ? boom("body") : "ok"), ($scope) => $scope._._, "__tests__/template.marko_2_fail#0:2/subscribe");
const $try_content2__setup = $try_content2__fail;
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $try_content__setup = $try_content__try;
const $fail__closure = /*@__PURE__*/ _closure($try_content2__fail);
const $fail = /*@__PURE__*/ _let("fail/2", $fail__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$fail($scope, true);
}));
function $setup($scope) {
	$fail($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
