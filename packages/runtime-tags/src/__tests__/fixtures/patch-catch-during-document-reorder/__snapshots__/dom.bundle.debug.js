// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
const $await_content2__$params = ($scope, nested) => _text($scope["#text/0"], nested);
const $catch_content2__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content2 = _content_resume("__tests__/template.marko/content#3", "nested <!>", "b%", 0, $catch_content2__$params);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<i> </i>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__setup__$global_nested = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_nested#9", ($scope) => $try_content2__await_promise($scope, $scope.$global.nested), "nested");
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__setup__$global_nested($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<s>caught</s>");
const $placeholder_content__waited = _let("waited/2", ($scope) => _text($scope["#text/1"], $scope.waited));
const $placeholder_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$placeholder_content__waited($scope, +$scope.waited + 1);
}));
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__waited($scope, 0);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko/content#0", "<button>loading <!></button>", " Db%", $placeholder_content__setup);
const $try_content__setup__$global_fail = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_fail#5", ($scope) => _text($scope["#text/0"], check($scope.$global.fail)), "fail");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<em> </em><!><!>", "D l%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $try_content__setup__$global_promise = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_promise#6", ($scope) => $try_content__await_promise($scope, $scope.$global.promise), "promise");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__setup__$global_fail($scope);
	$try_content__setup__$global_promise($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p><!><!>", "D l%", $try_content__setup, $placeholder_content, $catch_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup);
