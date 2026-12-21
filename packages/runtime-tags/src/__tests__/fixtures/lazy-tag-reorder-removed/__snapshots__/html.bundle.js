// child.marko
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let shared = input.shared;
	let count = 0;
	_html(`<button${_attr_class(input.label)}>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0))}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		g: input.label,
		h: shared,
		i: count
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush$1, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $tick__closures = /* @__PURE__ */ new Set();
	const shared = {
		held: 1,
		streamed: 2
	};
	$Child_withLoadAssets({
		label: "first",
		shared: { first: 3 }
	});
	let tick = 0;
	_html(`<button class=tick>update</button>${_el_mark($scope0_id, "c")}<button class=hide>hide</button>${_el_mark($scope0_id, "d")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				$Child_withLoadAssets({
					label: "held",
					shared
				});
				_await($scope2_id, "c", resolveAfter("done", 2), (value) => {
					const $scope5_id = _scope_id();
					_html(_text_mark($scope5_id, "a", value));
					_scope($scope5_id, {});
				});
				_subscribe($tick__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1", 0);
				_resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "e");
	_await($scope0_id, "f", resolveAfter("streamed", 1), (label) => {
		_scope_id();
		$Child_withLoadAssets({
			label,
			shared
		});
	}, 0);
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		g: shared,
		h: tick,
		k: $tick__closures
	});
}, 1);
