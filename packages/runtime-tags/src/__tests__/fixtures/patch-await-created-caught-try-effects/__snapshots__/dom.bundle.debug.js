// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
function fail() {
	throw new Error("failed");
}
const $try_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => {
	_debug_el_read($scope._._._["#output/0"]).append("body script ");
	_lifecycle($scope, { onMount: function() {
		_debug_el_read($scope._._._["#output/0"]).append("body mount ");
	} });
});
const $try_content__setup = ($scope) => {
	_text($scope["#text/0"], fail());
	$try_content__setup__script($scope);
};
const $catch_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _debug_el_read($scope._._._["#output/0"]).append("catch script "));
const $catch_content__setup = $catch_content__setup__script;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<i>caught</i>", 0, $catch_content__setup);
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<b> </b>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_promise#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
