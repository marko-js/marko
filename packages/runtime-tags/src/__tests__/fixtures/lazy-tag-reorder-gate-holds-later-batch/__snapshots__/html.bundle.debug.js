// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let shared = input.shared;
	let count = 0;
	let value = "ok";
	_html(`<button${_attr_class(input.label)}>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0))}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}<input${_attr_input_value($scope0_id, "#input/3", value, _resume_scoped(function(next) {
		if (next.length < 5) value = next;
	}, "__tests__/child.marko/fn/$valueChange#0", $scope0_id))}${_attr_class(input.label + "-input")}>${_el_mark($scope0_id, "#input/3")}`);
	_script($scope0_id, "__tests__/child.marko/effect#1");
	_scope($scope0_id, {
		input_label: input.label,
		shared,
		count
	}, "__tests__/child.marko", 0, {
		input_label: ["input.label"],
		shared: "6:6",
		count: "7:6",
		"ControlledHandler:#input/3": ["valueChange", "12:51"]
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const shared = {
		held: 1,
		streamed: 2
	};
	$Child_withLoadAssets({
		label: "first",
		shared: { first: 3 }
	});
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		$Child_withLoadAssets({
			label: "held",
			shared
		});
		_await($scope1_id, "#text/2", resolveAfter("done", 2), (value) => {
			const $scope4_id = _scope_id();
			_html(_escape(value));
		}, 0);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#0");
	_await($scope0_id, "#text/3", resolveAfter("streamed", 1), (label) => {
		const $scope2_id = _scope_id();
		$Child_withLoadAssets({
			label,
			shared
		});
	}, 0);
}, 1);
