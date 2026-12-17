// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let value = "ok";
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}<input${_attr_input_value($scope0_id, "c", value, _resume_scoped(function(next) {
		if (next.length < 5) value = next;
	}, "a0", $scope0_id))}>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { d: count });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush$1, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		$Child_withLoadAssets({});
		_await($scope1_id, "c", resolveAfter("done", 1), (x) => {
			_scope_id();
			_html(`<p>${_escape(x)}</p>`);
		}, 0);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "b0");
}, 1);
