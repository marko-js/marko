// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let shared = input.shared;
	let count = 0;
	_html(`<button${_attr_class(input.label)}>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0))}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, {
		input_label: input.label,
		shared,
		count
	}, "__tests__/child.marko", 0, {
		input_label: ["input.label"],
		shared: "6:6",
		count: "7:6"
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $tick__closures = new Set();
	const shared = {
		held: 1,
		streamed: 2
	};
	$Child_withLoadAssets({
		label: "first",
		shared: { first: 3 }
	});
	let tick = 0;
	let show = true;
	_html(`<button class=tick>update</button>${_el_mark($scope0_id, "#button/2")}<button class=hide>hide</button>${_el_mark($scope0_id, "#button/3")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				$Child_withLoadAssets({
					label: "held",
					shared
				});
				_await($scope2_id, "#text/2", tick ? new Promise(() => {}) : resolveAfter("done", 2), (value) => {
					const $scope5_id = _scope_id();
					_html(_text_mark($scope5_id, "#text/0", value));
					_scope($scope5_id, {}, "__tests__/template.marko", "13:6");
				});
				_subscribe($tick__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "11:4"), "__tests__/template.marko/subscribe/tick#1", 0);
				_resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko/content#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/4");
	_await($scope0_id, "#text/5", resolveAfter("streamed", 1), (label) => {
		const $scope3_id = _scope_id();
		$Child_withLoadAssets({
			label,
			shared
		});
	}, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		shared,
		tick,
		"ClosureScopes:tick/10": $tick__closures
	}, "__tests__/template.marko", 0, {
		shared: "4:8",
		tick: "6:6"
	});
}, 1);
