// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}<button id=two>take</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", resolveAfter("done", 1), (v) => {
			_scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_attr("body", "data-mode", "loading");
				_portal_resume($scope3_id, "a0", 1);
				_scope($scope3_id, {});
				return 0;
			}
		}, $scope1_id, "a");
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, void 0, "a2");
	_if(() => {}, $scope0_id, "d");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		e: open,
		g: $open__closures
	});
}, 1);
