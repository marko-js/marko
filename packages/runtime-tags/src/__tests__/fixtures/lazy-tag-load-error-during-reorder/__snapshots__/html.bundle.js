// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span>child</span>");
});

// template.marko
withLoadAssets(() => child_default, "a", flush$1, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	_html(`<button>show</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {}, $scope2_id, "a");
			_subscribe($show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1");
		}, void 0, (err) => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "a", err.message, _write_guard($scope5_reason, 0))}</em>`);
			_write_if($scope5_reason, 0) && _scope($scope5_id, {});
		}, 0, "b4");
		_await($scope1_id, "b", resolveAfter("done", 4), (value) => {
			_scope_id();
			_html(`<b>${_escape(value)}</b>`);
		}, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading outer");
	}, void 0, "b3");
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_if(() => {}, $scope3_id, "a");
		_await($scope3_id, "b", resolveAfter("discarded", 4), (value) => {
			_scope_id();
			_html(_escape(value));
		}, 0);
		_subscribe($show__closures, _scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			Ce: 1
		}), "b2");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading local");
	}, (err) => {
		const $scope9_reason = _scope_reason();
		const $scope9_id = _scope_id();
		_html(`<i>${_text_mark($scope9_id, "a", err.message, _write_guard($scope9_reason, 0))}</i>`);
		_write_if($scope9_reason, 0) && _scope($scope9_id, {});
	}, "b5", "b6");
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: $show__closures });
}, 1);
