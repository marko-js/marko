// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", resolveAfter("done", 1), (v) => {
					const $scope4_id = _scope_id();
					_portal_attr("body", "data-mode", "done");
					_portal_resume($scope4_id, "a1", 1);
					_portal_body("body", () => {
						_scope_id();
						_html("<span id=late>late</span>");
					}, $scope4_id, "c");
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_resume($scope3_id, "a0", 1);
				_html("<span>loading</span>");
			}, void 0, "a2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a3");
	_scope($scope0_id, { c: open });
}, 1);
