// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span>loaded</span>");
});

// fail.marko
var fail_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span>child</span>");
});

// template.marko
withLoadAssets(() => child_default, "a", flush$1, "_a");
withLoadAssets(() => fail_default, "b", flush$1, "_b");
var template_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {}, $scope1_id, "a");
		_await($scope1_id, "b", resolveAfter("ok", 2), (value) => {
			const $scope6_id = _scope_id();
			let count = 0;
			let text = "ok";
			_html(`<input${_attr_input_value($scope6_id, "a", text, _resume_scoped(function(next) {
				if (next.length < 5) text = next;
			}, "c0", $scope6_id))}>${_el_mark($scope6_id, "a")}<button>${_escape(value)} ${_text_mark($scope6_id, "d", count, 2)}</button>${_el_mark($scope6_id, "b")}`);
			_script($scope6_id, "c2");
			_scope($scope6_id, { g: count });
		});
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "c3");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "c4");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_try($scope2_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_if(() => {}, $scope3_id, "a");
			_subscribe($show__closures, _scope($scope3_id, {
				_: _scope_with_id($scope2_id),
				Cd: 1
			}), "c5");
		}, void 0, (err) => {
			const $scope8_reason = _scope_reason();
			const $scope8_id = _scope_id();
			_html(`<em>${_text_mark($scope8_id, "a", err.message, _write_guard($scope8_reason, 0))}</em>`);
			_write_if($scope8_reason, 0) && _scope($scope8_id, {});
		}, 0, "c6");
		_await($scope2_id, "b", resolveAfter("caught", 2), (value) => {
			const $scope10_id = _scope_id();
			let count = 0;
			let text = "ok";
			_html(`<input${_attr_input_value($scope10_id, "a", text, _resume_scoped(function(next) {
				if (next.length < 5) text = next;
			}, "c1", $scope10_id))}>${_el_mark($scope10_id, "a")}<button>${_escape(value)} ${_text_mark($scope10_id, "d", count, 2)}</button>${_el_mark($scope10_id, "b")}`);
			_script($scope10_id, "c7");
			_scope($scope10_id, { g: count });
		});
		_scope($scope2_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "c8");
	_script($scope0_id, "c9", 0);
	_scope($scope0_id, { d: $show__closures });
	_resume_branch($scope0_id);
}, 1);
