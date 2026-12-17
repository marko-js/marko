// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__$params = ($scope, nested) => _text($scope["#text/0"], nested);
const $catch_content2__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content2 = _content_resume("__tests__/template.marko_6*content", "nested <!>", "b%", 0, $catch_content2__$params);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<i> </i>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, resolveAfter("nested", 7));
};
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<b> </b>", "D ", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__attempt = /*@__PURE__*/ _closure_get("attempt/2", ($scope) => $try_content__await_promise($scope, $scope._.attempt === 1 ? resolveAfter("body", 3) : Promise.reject(new Error("nope"))), 0, "__tests__/template.marko_2_attempt#0:1/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__attempt($scope);
	$await_content($scope);
};
const $placeholder_content__attempt = /*@__PURE__*/ _closure_get("attempt/2", ($scope) => _text($scope["#text/1"], $scope._.attempt), 0, "__tests__/template.marko_1_attempt#0:1/subscribe");
const $placeholder_content__setup__script = _script("__tests__/template.marko_1", ($scope) => {
	_lifecycle($scope, {
		onMount: function() {
			console.log("placeholder mounted");
		},
		onDestroy: function() {
			console.log("placeholder destroyed");
		}
	});
	_on($scope["#button/0"], "click", function() {
		$attempt($scope._, +$scope._.attempt + 1);
	});
});
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__attempt($scope);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_1*content", "<button>retry <!></button>", " Db%", $placeholder_content__setup);
const $attempt__closure = /*@__PURE__*/ _closure($placeholder_content__attempt, $try_content__attempt);
const $attempt = /*@__PURE__*/ _let("attempt/1", $attempt__closure);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
function $setup($scope) {
	$attempt($scope, 1);
	$try($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
