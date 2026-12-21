// tags/reader.marko
const $template$1 = "<span></span><!><!>";
const $walks$1 = " b%c";
const $setup$1 = ($_) => {};
const $for_content__setup__script = _script("__tests__/tags/reader.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.f();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $input$1 = ($scope, input) => {
	_attr($scope["#span/0"], "data-n", Object.keys(input).length);
	$for($scope, [[input.onGet()]]);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = ($_) => {};
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $input$1($scope["#childScope/0"], {
	onRead: $onRead($scope),
	onGet: $onGet
}));
const $input = ($scope, input) => $input_title($scope, input.title);
function $onGet() {
	return this.onRead;
}
const $onRead = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$onGet#1"] = $onGet;
_resumed["__tests__/template.marko/fn/$onRead#0"] = $onRead;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
