// template.marko
const $template = "<!><!><!><!><!>";
const $walks = "b%b%b%c";
const $await_content3__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/1"], "click", function() {
	document.querySelector("button").textContent = "After";
}));
const $await_content3__setup = $await_content3__setup__script;
const $await_content3__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content3 = _content_resume("__tests__/template.marko/content#2", "Rejected C");
const $await_content3 = /*@__PURE__*/ _await_content("#text/0", "<div>Resolved C: <!></div><button>Before</button>", "Db%l ", $await_content3__setup);
const $try_content3__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content3__$params);
const $try_content3__setup = ($scope) => {
	$await_content3($scope);
	$try_content3__await_promise($scope, resolveAfter("C Value", 2));
};
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content2 = _content_resume("__tests__/template.marko/content#1", "Rejected B");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<div>Resolved B: <!></div>", "Db%");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, rejectAfter(new Error("rejected b"), 1));
};
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content = _content_resume("__tests__/template.marko/content#0", "Rejected A");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<div>Resolved A: <!></div>", "Db%");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("A Value", 2));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $try3 = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content3__setup, 0, $catch_content3);
function $setup($scope) {
	$try($scope);
	$try2($scope);
	$try3($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
