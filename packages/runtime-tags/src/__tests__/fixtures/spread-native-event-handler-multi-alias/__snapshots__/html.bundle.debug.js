// template.marko
function $onClick() {
	document.getElementById("el").textContent += "[onClick(parent)]";
}
function $onclick() {
	throw new Error("Should never be called.");
}
_resume("__tests__/template.marko/fn/$onClick#1", $onClick);
_resume("__tests__/template.marko/fn/$onclick#0", $onclick);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=el></div>");
	const MyButton = { content: _content("__tests__/template.marko/content#2", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<button");
		_attrs_partial_content(input, { "on-click": 1 }, "#button/0", $scope1_id, "button");
		_html(`</button>${_el_mark($scope1_id, "#button/0")} `);
		_script($scope1_id, "__tests__/template.marko/effect/input#3");
		_script($scope1_id, "__tests__/template.marko/effect#4");
		_scope($scope1_id, { input_onClick: input.onClick }, "__tests__/template.marko", "2:2", {
			input_onClick: ["input.onClick", "2:18"],
			"EventAttributes:#button/0": ["...input", "3:14"]
		});
	}, $scope0_id) };
	MyButton.content({
		"on-click": $onclick,
		onClick: $onClick,
		content: _content("__tests__/template.marko/content#5", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html("Click Me");
		}, $scope0_id)
	});
}, 1);
