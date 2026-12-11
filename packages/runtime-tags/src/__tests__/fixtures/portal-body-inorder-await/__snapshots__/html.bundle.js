// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_portal_body("body", () => {
				const $scope2_id = _scope_id();
				_html("<div class=modal>");
				_await($scope2_id, "a", resolveAfter("loaded", 1), (v) => {
					_scope_id();
					_html(`<span class=res>${_escape(v)}</span>`);
				}, 0);
				_html("</div>");
			}, $scope1_id, "a");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "b")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, { c: open });
}, 1);
