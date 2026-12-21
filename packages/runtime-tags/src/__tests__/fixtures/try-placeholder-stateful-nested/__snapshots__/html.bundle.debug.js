// tags/note.marko
var note_default = _template("__tests__/tags/note.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.label, $wg__input_label)}</span>`);
	_script($scope0_id, "__tests__/tags/note.marko/effect/input_label#0", $wg__input_label);
	_scope($scope0_id, { input_label: input.label }, "__tests__/tags/note.marko", 0, { input_label: ["input.label"] });
	$wg__input_label || _resume_branch($scope0_id);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $clicks__closures = new Set();
	let clicks = 0;
	_html(`<button>clicks ${_text_mark($scope0_id, "#text/1", clicks, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("outer", 2), (outer) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_escape(outer)} ${_text_mark($scope2_id, "#text/1", clicks, 2)}</p>`);
			_try($scope2_id, "#text/2", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", resolveAfter("inner", 4), (inner) => {
					const $scope4_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id();
					note_default({ label: `${inner} ${clicks}` });
					_subscribe($clicks__closures, _scope($scope4_id, {
						inner,
						"#childScope/0": _existing_scope($childScope),
						"ClosureSignalIndex:clicks/4": 1
					}, "__tests__/template.marko", "11:8", { inner: "11:14" }), "__tests__/template.marko/subscribe/clicks#2", 0);
					_resume_branch($scope4_id);
				});
				_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "9:6");
			}, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				note_default({ label: "inner placeholder" });
			}, void 0, "__tests__/template.marko/content#4");
			_subscribe($clicks__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), "__tests__/template.marko/subscribe/clicks#1");
		});
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		note_default({ label: "outer placeholder" });
	}, void 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		clicks,
		"ClosureScopes:clicks/4": $clicks__closures
	}, "__tests__/template.marko", 0, { clicks: "3:6" });
}, 1);
