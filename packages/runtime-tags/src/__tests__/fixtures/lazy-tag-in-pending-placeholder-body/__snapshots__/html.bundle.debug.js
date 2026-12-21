// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let value = "ok";
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<input${_attr_input_value($scope0_id, "#input/2", value, _resume_scoped(function(next) {
		if (next.length < 5) value = next;
	}, "__tests__/child.marko/fn/$valueChange#0", $scope0_id))}>${_el_mark($scope0_id, "#input/2")}`);
	_script($scope0_id, "__tests__/child.marko/effect#1");
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, {
		count: "1:6",
		"ControlledHandler:#input/2": ["valueChange", "8:20"]
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		$Child_withLoadAssets({});
		_await($scope1_id, "#text/2", resolveAfter("done", 1), (x) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_escape(x)}</p>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#0");
}, 1);
