// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
function boom() {
	throw new Error("nope");
}
function rendered(value) {
	document.body.dataset.bodyRendered = "1";
	return value;
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__show = /*@__PURE__*/ _closure_get("show/3", ($scope) => _text($scope["#text/0"], rendered($scope._._.show)), ($scope) => $scope._._, "__tests__/template.marko/subscribe/show#1");
const $try_content__setup = ($scope) => {
	$try_content__show($scope);
	_text($scope["#text/1"], boom());
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<span> </span> ", "D l ", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/2", ($scope) => {
	$if($scope, $scope.show ? 0 : 1);
	$show__closure($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
